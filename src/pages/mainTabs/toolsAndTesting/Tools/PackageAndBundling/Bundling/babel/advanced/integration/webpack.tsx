import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Webpack = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/advanced/integration/webpack';

  return (
    <>
      <PageLayout>
        <PageTitle title="With Webpack" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Webpack;
