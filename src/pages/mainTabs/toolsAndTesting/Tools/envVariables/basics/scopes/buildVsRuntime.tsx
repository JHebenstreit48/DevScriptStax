import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BuildVsRuntime = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/basics/scopes/buildVsRuntime';

  return (
    <>
      <PageLayout>
        <PageTitle title="Build vs Runtime" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BuildVsRuntime;
