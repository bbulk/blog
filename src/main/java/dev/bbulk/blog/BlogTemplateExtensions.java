package dev.bbulk.blog;

import java.util.Comparator;
import java.util.List;

import io.quarkiverse.roq.frontmatter.runtime.model.RoqCollection;
import io.quarkiverse.roq.plugin.tagging.RoqTaggingTemplateExtension;
import io.quarkiverse.roq.plugin.tagging.RoqTaggingTemplateExtension.TagCount;
import io.quarkus.qute.TemplateExtension;

@TemplateExtension
public class BlogTemplateExtensions {

    /**
     * The most used tags of a collection, most used first; tags used equally often by name.
     */
    public static List<String> popularTags(RoqCollection collection, int limit) {
        return RoqTaggingTemplateExtension.tagsCount(collection).stream()
                .sorted(Comparator.comparing(TagCount::count).reversed().thenComparing(TagCount::name))
                .limit(limit)
                .map(TagCount::name)
                .toList();
    }
}
