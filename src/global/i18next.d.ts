import "i18next";
import website from "@i18n/hy/website.json";
import pages from "@i18n/hy/pages.json";
import common from "@i18n/hy/common.json";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "common";
    resources: {
      common: typeof common;
      website: typeof website;
      pages: typeof pages;
    };
  }
}