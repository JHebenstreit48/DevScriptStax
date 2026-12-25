import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Polyfills = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics/core/polyfills';

  return (
    <>
      <PageLayout>
        <PageTitle title="Polyfills (core-js)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Polyfills;
