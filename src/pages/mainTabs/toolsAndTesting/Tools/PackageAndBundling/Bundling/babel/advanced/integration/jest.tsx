import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Jest = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/advanced/integration/jest';

  return (
    <>
      <PageLayout>
        <PageTitle title="With Jest" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Jest;
