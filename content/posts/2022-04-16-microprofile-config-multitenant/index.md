---
title: "How to create a Multi-Tenant Configuration with Microprofile Config"
date: 2022-04-16 11:34:06 +0000
description: "Multi-Tenancy is often used in microservices or enterprise applications. Most articles out there focus on multi-tenant configuration using a multi-tenant database. But Microprofile Config allows for a much more flexible configuration with all sorts of config sources and a structured configuration hierarchy. Since there is no standard solution (yet) in the Microprofile Config specification, I […]"
link: /java/microprofile-config-multitenant/
tags:
  - config
  - java
  - microprofile
  - multitenancy
---
Multi-Tenancy is often used in microservices or enterprise applications. Most articles out there focus on multi-tenant configuration using a multi-tenant database.\
But [Microprofile Config](https://microprofile.io/microprofile-config/) allows for a much more flexible configuration with all sorts of config sources and a structured configuration hierarchy. Since there is no standard solution (yet) in the Microprofile Config specification, I will show you in the following example, how easy it is to create this feature just based on Microprofile Config.

The complete example, running on Quarkus, is available on [GitHub](https://github.com/bbulk/examples.multi-tenant-config).

## Resolving the Tenant

The first thing you need for a multi-tenant configuration is the tenant. In this example, I extract the information about the current tenant from the path for each request, so my resource is annotated like this:

```java
@Path("/{tenant}/hello")
public class GreetingResource { ... }
```

To keep things clean and structured, I'm using a standard JAX-RS `ContainerRequestFilter` to retrieve the tenant.

```java
@Inject
TenantInfo tenantInfo;

@Override
public void filter(ContainerRequestContext requestContext) {
    requestContext.getUriInfo().getPathParameters().get("tenant").stream()
        .findFirst()
        .ifPresent(contextValue -> tenantInfo.name = contextValue);
}
```

The `TenantInfo` class is just a simple class, which stores all tenant relevant information. I'm just using a tenant name here, but it can be whatever you need.

```java
@RequestScoped
public class TenantInfo {
    public String name = "default";
}
```

It is important, that you define the class as `@RequestScoped`, so that every request to your application gets its own instance. In my case, there is also a default tenant name, in case there will be other resources without any tenant information. I will also use this later to define default config values for cases where no tenant information is available in the active context.

## Adding multi-tenancy

In a multi-tenant configuration, we need the possibility to set a configuration for each tenant. Therefore, I prefixed my config keys with `tenant/{tenantName}`, which is used to set a value for a tenant. To make this work seamlessly, I first created a custom config source, which acts as a filter.

```java
@Startup
@Singleton
public class ContextEnrichmentSource implements ConfigSource {

    private static final String MY_CONFIGS_PREFIX = "bbulk_";
    public static final String TENANT_PREFIX = "tenant/";

    private static CDI<Object> cdi;

    @PostConstruct
    public void init() { cdi = CDI.current(); }

    @Override
    public int getOrdinal() {
        // execute this filter before anything else
        return 500;
    }

    @Override
    public String getValue(String property) {
        if (cdi != null) {
            if (!property.startsWith(TENANT_PREFIX) && property.startsWith(MY_CONFIGS_PREFIX)) {
                TenantInfo tenantInfo = cdi.select(TenantInfo.class).get();
                String tenantProperty = TENANT_PREFIX + tenantInfo .name + "." + property;

                // find transformed property name
                Config config = ConfigProvider.getConfig();
                return config.getConfigValue(tenantProperty).getValue();
            }
        }
        return null;
    }
}
```

It basically takes a config key like `bbulk_message` and does a lookup for the transformed config key `tenant/{tenantName}.bbulk_message`. Now there a few things to take note of:

- Config sources are traversed in descending ordinality. By default, a custom config source has an ordinality of 100, which is probably the lowest. Since we want it to act as a filter, it has to come first and we have to overwrite the ordinality with let's say 500. This may depend on your existing config sources and Microprofile runtime.
- To transform the config key, we need to access the previously stored tenant information from our CDI Bean. But CDI injection is not available inside custom config sources and even calling `CDI.current()` does not work in this context. So I'm using a little trick to get the CDI context anyways: The annotations `@Startup @Singleton` will create another CDI bean of this class, which assigns the existing CDI context to a static variable. This is now accessible for other instances and can be used to find the necessary tenant information.
- Once we have transformed the config key, we can retrieve the new key via `config.getConfigValue(tenantProperty)` from the config chain. The filter of course ignores values, which are already transformed to prevent infinite cycles.

## Accessing the configuration

Now all things are set and we are able to access tenant configurations in the desired way, like this:

```java
@Inject
@ConfigProperty(name = "bbulk_message")
Provider<String> configString;

public String getGreeting() {
    return configString.get();
}
```

and with the following config, the application gets the correct message for each tenant.

```ini
tenant/someTenant1.bbulk_message=Hello Mark!
tenant/someTenant2.bbulk_message=Bonjour Laura!
```

You can also inject your configuration without the `Provider`. Then you need to make sure there is a default value at the injection point or in your underlying configuration.

In my example, I implemented another custom config source `TenantConfigSource`. It takes care of only tenant-specific configuration, but it's not necessary if the existing config sources are sufficient for your application.\
At this point you can use Microprofile Config as usual. Add some caching, implemented calls to remotely stored configs, add a database or whatever you need.
