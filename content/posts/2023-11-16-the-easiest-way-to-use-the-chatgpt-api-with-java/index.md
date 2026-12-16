---
title: "The Easiest Way to Use the ChatGPT API with Java"
date: 2023-11-16 17:28:58 +0100
description: "In this short blog post, I'll show you how you can access the ChatGPT API with modern Java code. You just need the current Java 21 (or higher) and nothing else - no dependencies to additional libraries or tools."
link: /java/the-easiest-way-to-use-the-chatgpt-api-with-java/
tags:
  - chatgpt
  - java
  - no-dependencies
  - scripting
---
In this short blog post, I'll show you how you can access the ChatGPT API with modern Java code. You just need the current Java 21 (or higher) and nothing else - no dependencies to additional libraries or tools.

## Install Java

If you don't have Java already installed or your Java version is not up to date, here are a few possibilities to get it quickly:

- The [JDK](https://www.oracle.com/de/java/technologies/downloads/) from Oracle
- The [JDK](https://adoptium.net/de/temurin/releases/) from Eclipse Foundation
- [SDK Man](https://sdkman.io/), a powerful cli tool to manage your JDKs

You can just take any JDK for this example. They all will work.

## Create an OpenAI Account

Before you can access the ChatGPT API, you have to create an account on their [website](https://platform.openai.com/signup/).\
Once this is done, go to the section "API Keys", where you can find your API key. You will need it in your Java program to access the API.

## Access the ChatGPT API

I am not the first one with a Java example of how to access the ChatGPT API. But, to be honest, many examples out there are written with outdated knowledge of Java, leading people to think that Java cannot be easy and readable. I will show you otherwise!

Here is modern Java (21) code for accessing the ChatGPT API:

```java
String apiKey = "your-api-key-here";

void main() throws IOException, InterruptedException {
    String response = sendPrompt("Hello ChatGPT-4!");
    System.out.println(response);
}

String sendPrompt(String message) throws IOException, InterruptedException {
    String body = STR."""
                {
                    "model": "gpt-4",
                    "messages": [{"role": "user", "content": "\{message}"}, 
                       {"role": "system", "content": "You are clownGPT and are always joking."}],
                    "max_tokens": 4000,
                    "temperature": 1.0
                }
                """;

    try (var client = HttpClient.newHttpClient()) {
        var request = HttpRequest.newBuilder()
                .POST(BodyPublishers.ofString(body))
                .uri(URI.create("https://api.openai.com/v1/chat/completions"))
                .setHeader("Content-Type", "application/json")
                .setHeader("Authorization", STR."Bearer \{apiKey}")
                .build();

        return client.send(request, BodyHandlers.ofString()).body();
    }
}
```

Save this e.g. in ChatGPT.java and then you can run it with

```bash
> java --source 21 --enable-preview ChatGPT.java
```

This code example is using no external dependencies, which makes it easier to be used as a Java script. You can read more about that in my previous blog post [Scripting in Java](https://blog.bbulk.dev/java/scripting-in-java/).\
It also utilizes String Templates to concisely implement the JSON payload for the API. This and the omitted class declaration are both preview features which made their debut in Java 21.\
Furthermore, the Java HTTP Client shows that you don't need external libraries for HTTP communication. It's already easy. Java has you covered!

## What's next?

That's up to you! Your ChatGPT journey begins here.\
Explore the [OpenAI API docs](https://platform.openai.com/docs/overview), try different endpoints, different models and become a ChatGPT expert!\
Java will support you on your journey and let you easily explore all the ChatGPT features.
