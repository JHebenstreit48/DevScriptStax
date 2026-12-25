import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LocalOverrides = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/tools/workflow/localOverrides';

  return (
    <>
      <PageLayout>
        <PageTitle title="Local Overrides" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LocalOverrides;
