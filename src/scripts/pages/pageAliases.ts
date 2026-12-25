const html = 'FrontEnd/HTML/Advanced/Topics';
const htmlUrl = '/front-end/html/advanced/topics';
const css = 'FrontEnd/CSS/Tools/Preprocessors';
const cssUrl = '/css/tools/preprocessors';
const db = 'BackEnd/Databases';

/**
 * Menu links whose page already exists under a different name.
 * Without this, a second copy of the page would be created.
 *
 * URL in the menu -> page file inside src/pages/mainTabs
 */
export const pageAliases: Record<string, string> = {
  [`${htmlUrl}/accessibility-and-media/accessibility`]: `${html}/WebAccessibility.tsx`,
  [`${htmlUrl}/seo-and-metadata/seo-best-practices`]: `${html}/SEO.tsx`,
  [`${htmlUrl}/seo-and-metadata/social-metadata`]: `${html}/SocialMetadata.tsx`,
  [`${htmlUrl}/modern-html-and-delivery/html5-features`]: `${html}/Features.tsx`,
  [`${htmlUrl}/modern-html-and-delivery/templates-and-slots`]: `${html}/TemplatesAndSlots.tsx`,
  [`${htmlUrl}/modern-html-and-delivery/resource-hints-and-preloading`]: `${html}/ResourceHintsAndPreloading.tsx`,
  [`${htmlUrl}/modern-html-and-delivery/security-and-linking`]: `${html}/SecurityAndLink.tsx`,

  [`${cssUrl}/less/core-features/variables-nesting`]: `${css}/Less/Fundamentals/VariablesAndNesting.tsx`,
  [`${cssUrl}/less/core-features/mixins-functions`]: `${css}/Less/Fundamentals/MixinsAndFunctions.tsx`,
  [`${cssUrl}/less/advanced/concepts/operations-colors`]: `${css}/Less/AdvancedConcepts/OperationsAndColors.tsx`,
  [`${cssUrl}/less/advanced/concepts/imports-scope`]: `${css}/Less/AdvancedConcepts/ImportsAndScope.tsx`,

  [`${cssUrl}/sass/syntax/scss-vs-sass`]: `${css}/SCSS/Fundamentals/SyntaxVsSass.tsx`,
  [`${cssUrl}/sass/syntax/partials-imports`]: `${css}/Sass/AdvancedConcepts/PartialsAndImports.tsx`,
  [`${cssUrl}/sass/advanced/best-practices/optimization`]: `${css}/Sass/BestPractices/Optimization.tsx`,
  [`${cssUrl}/sass/advanced/best-practices/debugging`]: `${css}/Sass/BestPractices/Debugging.tsx`,
  [`${cssUrl}/sass/advanced/best-practices/style-guidelines`]: `${css}/SCSS/BestPractices/StyleGuidelines.tsx`,

  '/mongodb/basics/mongoose/introduction': `${db}/MongoDB/Basics/Mongoose/Overview.tsx`,
  '/mongodb/intermediate/aggregation/introduction': `${db}/MongoDB/Intermediate/Aggregation/Overview.tsx`,
  '/firebase/basics/storage/introduction': `${db}/Firebase/Basics/Storage/Overview.tsx`,

  '/languages/python/advanced/concurrency/async-await-and-asyncio':
    'Languages/Python/Advanced/Concurrency/AsyncioPatterns.tsx',
};