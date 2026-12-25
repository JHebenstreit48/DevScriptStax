import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Transpile = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/PackageAndBundling/Bundling/babel/basics/core/transpile';

  return (
    <>
      <PageLayout>
        <PageTitle title="Transpile JS/TS" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Transpile;
