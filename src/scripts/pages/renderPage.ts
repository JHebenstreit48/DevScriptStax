type PageDetails = {
  componentName: string;
  notePath: string;
  title: string;
};

/** Write a page in the same style as the hand-made ones */
export function renderPage({ componentName, notePath, title }: PageDetails): string {
  return `import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ${componentName} = () => {
  const markdownFilePath = '${notePath}';

  return (
    <>
      <PageLayout>
        <PageTitle title="${title.replace(/"/g, '&quot;')}" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ${componentName};
`;
}