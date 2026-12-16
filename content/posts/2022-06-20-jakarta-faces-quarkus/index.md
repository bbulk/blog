---
title: "Speed up your Frontend Development with Supersonic Jakarta Faces"
date: 2022-06-20 18:31:29 +0000
description: "How much time does it take you to create a frontend for your business application? Probably more than you'd like! I'm not talking about product presentation websites or online shops with literally millions of users. I'm talking about things like a configuration frontend, business data dashboards or similar use cases. For these cases, I'm going […]"
link: /java/jakarta-faces-quarkus/
tags:
  - faces
  - jakartaee
  - java
  - jsf
  - primefaces
  - quarkus
---
How much time does it take you to create a frontend for your business application?

Probably more than you'd like! I'm not talking about product presentation websites or online shops with literally millions of users. I'm talking about things like a configuration frontend, business data dashboards or similar use cases.\
For these cases, I'm going to show you a high productivity setup, consisting of 3 key technologies:

- Quarkus
- Jakarta Faces (formerly known as Java Server Faces)
- PrimeFaces

Each technology provides a key element for my productive setup, which I'll explain in the next sections.

## Supersonic Developer Cycles with Quarkus

[Quarkus](https://quarkus.io/) is a relatively new web framework in the Java world. If you haven't heard about it until now, you should definitely check it out!\
I'm using it for one of its key features: **Live Reload**. This enables me to make quick changes in my codebase and directly see the results with the next refresh. On top of that, the Live Reload feature is extended with a feature called [Continuous Testing](https://quarkus.io/guides/continuous-testing), which executes tests, that are affected by your code changes, on every reload.\
Quarkus also delivers unequaled performance, which is a nice plus for our website example.\
The Live Reload feature is the base for my productive setup. This kind of feature is also standard in popular client-side JavaScript frameworks.

To start Quarkus with this Live Reload feature, just start it in the standard development mode with

```bash
mvn quarkus:dev
```

Easy, right? Then let's go on.

## Less Code with Jakarta Faces

Jakarta Faces is a component-based server-side-rendering MVC framework. You may be surprised at this point, because server-side-rendering is not very popular these days. But of course a reason, why I'm using it. The big advantage of server-side-rendering is, that there is a lot less code to write and care about! You actually don't have to write a single endpoint in your backend. A lot of things are done automatically on the server-side for you.\
This again contributes to the productive setup I'm aiming for.

Here is a quick example of how you get data from the backend to show up in the frontend. Take any CDI-scoped Bean with an additional `@Named` annotation:

```java
@Named
@RequestScoped
public class MyExampleView {
    private String message;
    public String getMessage() { return message; }
}
```

Then you can access this field in your HTML by using

```html
#{myExampleView.message}
```

That's it! Nothing else to do for databinding.

Quarkus officially only supports the [Microprofile specification](https://microprofile.io/), but thankfully Apache MyFaces (an implementation of Jakarta Faces) provides an extension for Quarkus. This is also available on the [Quarkus Starter Website](https://code.quarkus.io/?e=org.apache.myfaces.core.extensions.quarkus%3Amyfaces-quarkus&extension-search=origin:other%20status:experimental).

Why Jakarta Faces and not any other server-side-rendering framework? Jakarta Faces integrates nicely with the existing CDI-base and Quarkus is built on it. It is also part of the Jakarta EE standard and you can use other parts, like Bean Validation for your input validation.

## There is a PrimeFaces Component for Everything

Now there is one downside about Jakarta Faces: writing new Faces components is not that easy for beginners and there are only the basic building blocks included. That's where [PrimeFaces](https://www.primefaces.org) comes into play!\
PrimeFaces offers a **huge open source component library** and probably has everything you need. It is also well documented in their [showcase](https://www.primefaces.org/showcase/index.xhtml), where you can see how each component looks, what customization options you have and the corresponding HTML & Java Code. (Side note: they are also providing components for Angular, React and Vue, in case you want to use PrimeFaces in other projects, as well)\
In addition to the components, PrimeFaces delivers some handy tools like PrimeFlex, Icons and Themes, so that you can create a modern looking website.

Here is a small example for how a component can be used. First the HTML snippet with a popup message component and a button.

```html
<p:growl id="growl" showDetail="true" />
<p:commandButton action="#{myExampleView.submit}"
    update="growl"
    value="Submit Message" />
```

The button calls a method `submit()` on the server, which will be this one

```java
public void submit() {
    FacesMessage msg = new FacesMessage(FacesMessage.SEVERITY_INFO, "My title!", "Hello :)");
    FacesContext.getCurrentInstance().addMessage(null, msg);
}
```

The method adds a new message, which will then be displayed by the popup message component.

So, with PrimeFaces you just have to pick the components you need, combine them and you'll have a website in no time. Again, super productive ;)

## The Setup

The setup of Jakarta Faces with PrimeFaces on Quarkus begins with the starter project, which I already [linked](https://code.quarkus.io/?e=org.apache.myfaces.core.extensions.quarkus%3Amyfaces-quarkus&extension-search=origin:other%20status:experimental) in the Quarkus section. Download it, and then you need to add the following two dependencies to your project:

```xml
<dependency>
    <groupId>org.primefaces</groupId>
    <artifactId>primefaces</artifactId>
    <version>11.0.0</version>
</dependency>
<dependency>
    <groupId>io.quarkus</groupId>
    <artifactId>quarkus-undertow</artifactId>
</dependency>
```

The first dependency is obviously for PrimeFaces. The second one, Undertow, is an implementation of the Servlet API. Quarkus doesn't include it by default and Jakarta Faces is built on servlets, so we have to include it.\
That's already it for the dependencies.

In contrast to the usual placement of HTML/CSS/JavaScript Code for Jakarta Faces, your root folder in Quarkus is `src/main/resources/META-INF/resources/`.\
I also recommend setting the MyFaces parameter `AUTOMATIC_EXTENSIONLESS_MAPPING` in your web.xml, which allows you to omit the file endings in the browser. You could use

```bash
http://localhost:8080/hello-faces
```

instead of the same URL with the postfix `.xhtml`.\
In addition, you can of course use your favorite tool for auto-refreshing the website on file changes to speed up visibility of changes.

A complete Hello-World setup example, with current versions of Quarkus, Jakarta Faces and PrimeFaces, is available on my [GitHub](https://github.com/bbulk/examples.supersonic-jakarta-faces).

## Conclusion

The combination of Quarkus, Jakarta Faces and PrimeFaces forms a very productive environment to create frontends. This high productivity is achieved by fast development cycles, less code to write and a huge library of existing components.\
As I mentioned in the beginning, this solution may not be the best approach for all kinds of frontends.\
In the end, some final words about the styling for your website: The whole styling of your website is done via CSS, which is the standard in the web. With all the predefined themes and stylings you can get with PrimeFaces, you are pretty much in the same position as with most popular client-side frameworks. There are good looking styles available, but you can also take the effort and fully customize the CSS to your needs.

Give it a try, you'll be surprised!
