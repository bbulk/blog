---
title: "Improve the readability of your tests with Microprofile Rest Client"
date: 2023-04-02 17:38:10 +0000
description: "How are you handling HTTP communication when you want to write higher level tests against your application? You're probably using frameworks like RestAssured for this. And that's fine! But is it always a good solution?"
link: /java/microprofile-rest-client-for-tests/
tags:
  - java
  - microprofile
  - readability
  - rest-client
  - testing
---
How are you handling HTTP communication when you want to write higher level tests against your application? You're probably using frameworks like [RestAssured](https://rest-assured.io/) for this. And that's fine!\
But is it always a good solution?

It's important to not solely focus on testing the technical aspects of your service, such as response codes or payload structure. It's equally important to test the business logic and ensure proper test setup. However, you don't want to unnecessarily complicate the testing process with excessive code. When there isn't a need to test anything technical, keeping the code minimal can lead to greater readability for both others and your future self.

This is where [Microprofile Rest Client](https://github.com/eclipse/microprofile-rest-client) comes into play.\
In this post I'll show you how lean and clean a Microprofile Rest Client is and what you need to add it to your project!

## Just a simple HTTP call

Let's start by taking a look how we can make an HTTP call to create some test data in our service. Since we're in a test environment, chances are high that RestAssured is already available. The call might look like this:

```java
given().spec(new RequestSpecBuilder().setBaseUri("http://example.com")
    .build()).body("myTestData")
    .when().post()
    .then().statusCode(200);
```

Unfortunately, it's not that easy to read and it feels a bit odd, if we're not even testing anything.\
Another good choice could be the integrated JDK HTTP client. You don't even need an extra dependency for it:

```java
HttpClient client = HttpClient.newBuilder().build();
HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("http://example.com"))
    .POST(BodyPublishers.ofString("myTestData"))
    .build();
client.send(request, BodyHandlers.discarding());
```

I think it's more readable, but also very long.

RestAssured and the JDK HTTP client are good choices for their use cases. But let me show the same example with the Microprofile Rest Client.

## The Microprofile Rest Client

Microprofile Rest Client is a specification that allows you to define your HTTP communication in clean, lean and declarative way. The basic idea is, that you define all the communication details in a separate interface — the implementation will be generated for you.\
A simple client interface for your service could look like this:

```java
@RegisterRestClient(baseUri = "http://example.com")
public interface MyRestClient {
    @POST
    void createSomeInformation(String information);

    @GET
    String getSomeInformation();
}
```

You can easily define HTTP methods, a body, query or path parameters and much more with minimal code. Check out their [GitHub](https://github.com/eclipse/microprofile-rest-client) page, if you want to learn more about all the possibilities of the specification.\
Calling this REST endpoint is as easy as calling any other method in your code:

```java
@RestClient
MyRestClient restClient;

restClient.createSomeInformation("myTestData");
```

In comparison to the previous examples, I think the Microprofile Rest Client is the clear winner. It is very concise and the technical details are a simple interface, so you don't even have to write the implementation.

To add Microprofile Rest Client to your project you usually just need this maven dependency:

```xml
<dependency>
    <groupId>org.eclipse.microprofile.rest.client</groupId>
    <artifactId>microprofile-rest-client-api</artifactId>
    <version>3.0.1</version>
</dependency>
```

It's just the API and your underlying server/runtime provides the implementation.

## The Setup for Testing

Since we are not using any runtime, but only plain tests, we need to provide the implementation by ourself. Here is a possible implementation for the Microprofile Rest Client:

```xml
<dependency>
    <groupId>org.jboss.resteasy.microprofile</groupId>
    <artifactId>microprofile-rest-client</artifactId>
    <version>2.1.1.Final</version>
    <scope>test</scope>
</dependency>
```

The Rest Client has a dependency on the Microprofile Config specification, so we also need an implementation for that:

```xml
<dependency>
    <groupId>io.smallrye.config</groupId>
    <artifactId>smallrye-config</artifactId>
    <version>3.2.0</version>
    <scope>test</scope>
</dependency>
```

With these dependencies in place, we're set for our unit test. To create the client without a server or managed runtime, we have to instantiate it manually. This doesn't require much effort and should be done in an `@BeforeEach` or `@BeforeAll` block. The quick and dirty solution would be as short as:

```java
@Test
public void testMyService() {
    MyRestClient restClient = RestClientBuilder.newBuilder()
        .baseUri(URI.create("https://example.com/"))
        .build(MyRestClient.class);

    // given
    restClient.createSomeInformation("myTestData");
    // when
    String information = restClient.getSomeInformation();
    // then
    assertEquals("myTestData", information);
}
```

I'm using JUnit 5 in this example, but it will work with any other testing framework, too. In fact, it will work in any standalone Java project. You can also find the working example on my [GitHub](https://github.com/bbulk/examples.rest-client-for-testing).

## Summary

We saw that the Microprofile Rest Client provides a declarative and clean syntax which improves the readability of our code. A good use-case for this are test setups, testing business logic and all other standalone Java programs that don't rely on a server framework or runtime.

It's really easy, give it a try!
