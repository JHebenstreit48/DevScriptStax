import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const OSAndShell = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/basics/loading/osAndShell';

  return (
    <>
      <PageLayout>
        <PageTitle title="OS & Shell" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default OSAndShell;
