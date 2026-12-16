---
title: "Lean Repositories with Jakarta Data"
date: 2025-01-19 18:17:31 +0100
description: "Learn how you can write simple repositories with Jakarta Data - A new API that combines benefits of JPA with modern ideas of Spring Data."
link: /java/repositories-with-jakarta-data/
tags:
  - data
  - jakartaee
  - java
  - quarkus
---
Are you working with Jakarta Persistence (JPA)? Or Hibernate? Then you might also wanna take a look at the latest specification under the Jakarta umbrella - Jakarta Data!

## What is Jakarta Data?

[Jakarta EE](https://jakarta.ee/) consists of a set of APIs for enterprise and cloud native development. In it's latest iteration, the new specifiation [Jakarta Data 1.0](https://jakarta.ee/specifications/data/1.0/jakarta-data-1.0) was added. Jakarta Data is - as you can probably guess by its name - inspired by Spring Data, which is quite popular in the Spring ecosystem. But instead of building on proprietary APIs, Jakarta Data is borrowing some APIs from Jakarta Persistence (formerly JPA).\
It is focusing on a simple, modern, declarative and type-safe programming model.

## Key Features of Jakarta Data

Let me compare Jakarta Data with two other popular choices: Jakarta Persistence and Spring Data.\
Like Spring Data, it also let's you write declarative queries, by just writing repositories via interface methods without the need to provide an implementation. Everything is already defined in method signatures and you can omit writing the boilerplate - it is generated for you. Neat!\
In Jakarta Persistence you had to write that code yourself.\
On the other side Jakarta Data is based on the annotations of Jakarta Persistence, so you can just reuse all your existing database entities. This is what API standards are for! This wouldn't have been possible with Spring Data.

So the best of both worlds? It get's even better.\
Jakarta Data is not only inspired by Spring Data and builds on proven standards, it takes them to the next level. Spring Data relies on some rules for method names to generate the implementation for your interface, like `Foo findByName(String name)`. These rules are sometimes not obvious and may feel like some hidden magic. Jakarta Data takes a different approach on how you have to define your repository methods, which doesn't feel like magic and is also completely type-safe. Let's take a look a some examples in the next section.

## A Simple Example: Jakarta Data in Action

Here is a fairly simple example of a book entity:

```java
@Entity
public class Book {
    @Id @GeneratedValue
    private Long id;
    @CreationTimestamp
    private Instant createdAt;
    @UpdateTimestamp
    private Instant modifiedAt;
    private String title;
    // getters + setters etc
}
```

Nothing new here. A standard entity, as it might be written with Jakarta Persistence.\
And a repository for our books:

```java
@Repository
public interface BookRepository extends CrudRepository<Book, Long> {
    @Delete
    void deleteAll();
    @Find
    Optional<Book> findBy(String title);
    @Find @OrderBy(Book_.TITLE)
    List<Book> getAll();
    @Find
    List<Book> getAllOrderedBy(Order<Book> order, Limit limit);
    @Find
    Page<Book> getAllBooksContaining(@Pattern String title, PageRequest page);
    @Query("FROM Book WHERE title LIKE :title")
    List<Book> getAllBooksContaining(@Param("title") String title);
}
```

There are several new things.\
First, repositories are defined by `@Repository`, which is the marker for your repository and it also registers it as a CDI bean, so that you can inject it wherever you need.\
Next, my repository extends an interface `CrudRepository`, provided by Jakarta Data. This already contains the most common CRUD queries. Therefore, it might happen, that some of your repository interfaces are empty, because all required queries are already available.\
And last but not least, some new annotations which accompany your interface methods to describe the queries.

## Type-Safety is Key

The defined repository methods are quite easy to understand, even if you don't know Jakarta Data or SQL.\
Compared to Spring Data, you might be surprised that you can freely choose the method names. All the type-safety is defined by the annotations, parameters and return type. No magic required.\
So, a parameter "title" refers to the corresponding field in the book entity. But what if there is a typo and you write "tilte" by accident? Jakarta Data will fail to compile with

```bash
no matching field named 'tilte' in entity class 'dev.bbulk.Book'
```

and chances are your favorite IDE is also telling you about it. So you will never be able to deploy faulty queries. Everything is checked at compile time.

Two more things worth mentioning:\
You may have noticed, that you can reference fields of the book entity by a static meta-model with `Book_.TITLE`.\
And Jakarta Data supports a simplified form of JPQL, so that you can omit obvious parts of your query and write

```java
FROM Book WHERE title LIKE :title
```

instead of

```java
SELECT m FROM Book m WHERE m.title LIKE :title
```

## Conclusion

Jakarta Data is quite new and there is a lot more to learn about it, that I cannot cover in a small blog post.\
You can of course read more in the [specification](https://jakarta.ee/specifications/data/1.0/jakarta-data-1.0) itself and [here](https://gavinking.substack.com/p/a-preview-of-jakarta-data-10) is an introduction by Gavin King, one of the creators of Hibernate.

As always, for all the details, take a look at my example repository on [Github](https://github.com/bbulk/examples.jakarta-data-repository). It is using Jakarta Data in a Quarkus application and also includes a bunch of tests.
