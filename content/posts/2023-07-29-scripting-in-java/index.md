---
title: "Scripting in Java"
date: 2023-07-29 16:50:17 +0200
description: "Scripting in Java? Yes, you are reading correctly. Java has never had a real reputation for scripting. It's still a compiled language, right? While this remains true, there have been some recent changes that allow for scripting-like usage of Java."
link: /java/scripting-in-java/
tags:
  - java
  - scripting
---
Scripting in Java? Yes, you are reading correctly.\
Java has never had a real reputation for scripting. It's still a compiled language, right?\
While this remains true, there have been some recent changes that allow for scripting-like usage of Java.

## Launching Java as a Script

Our journey to scripting in Java starts with Java 11 and [JEP 330](https://openjdk.org/jeps/330) - Launch Single-File Source-Code Programs.\
Before Java 11, you first had to compile a .java source code files to a .class file. Only then could you run that .class file, as shown in this example:

```bash
> javac MyScript.java
> java MyScript
```

This is a standard workflow for a compiled language, but very impractical for scripting.\
Java 11 allows you to directly run a single source code file, so you only need a one-liner:

```bash
> java MyScript.java
```

This is now like executing a script in any other scripting language.\
Moreover, you can even go further and create so-called "shebang" files. For details, check out JEP 330.

## Improvements in Java 21

Java 21 is about to enter the stage in less than 2 months!\
Or, if you cannot wait (like me), you can already download the [Java 21 Early Access](https://jdk.java.net/21/) Version and have fun with it.\
As shown above, we can already *run* Java programs like a script. The next step is that we make the content *look* more like a script.

Java is a highly structured language and excels at large projects. This is due to several concepts that are baked into the language, such as OOP/classes, static modifiers or visibility modifiers. Therefore, the classic `HelloWorld` looks like this:

```java
class HelloWorld { 
    public static void main(String[] args) { 
        System.out.println("Hello, World!");
    }
}
```

But these features don't add much value if we only want to write a single script file.\
Java 21 introduces [JEP 445](https://openjdk.org/jeps/445) - Unnamed Classes and Instance Main Methods (Preview).\
It allows us to omit the outer class, the static modifier, the visibility modifiers and even the main method parameters. Behind the scenes, Java creates an unnamed class and an instance of it for you. So, this is not a fundamental change of the language. It fits within the general structure and is comparable to the unnamed module introduced in Java 9, when you are not explicitly using modules in your application.

If we remove these unused concepts, we can reduce the code to:

```java
void main() {
    System.out.println("Hello, World!");
}
```

You can basically just write your functions!\
The `main()` function happens to be your predefined entry-point. For all the details, check out the link to JEP 445.

## Bonus: Using Preview Features

As you may have noticed, JEP 445 is a [Preview Feature](https://openjdk.org/jeps/12).\
Preview Features may still change in the future, so you have to explicitly enable them.\
However, they are production ready, just like any other feature.

So, right now, you cannot use all the above features with just:

```bash
> java MyScript.java
```

You have to enable the Preview Feature with command line flags:

```bash
> java --source 21 --enable-preview MyScript.java
```

Once those Unnamed Classes and Instance Main Methods are out of preview (fingers crossed for Java 22), you can use the short version.
