package dev.bbulk.blog;

import java.time.Year;

import io.quarkus.qute.TemplateGlobal;

@TemplateGlobal
public class BlogTemplateGlobals {

    /**
     * The year the site was generated in; the deploy workflow rebuilds daily, so the copyright year rolls over by itself.
     */
    static int currentYear() {
        return Year.now().getValue();
    }
}
