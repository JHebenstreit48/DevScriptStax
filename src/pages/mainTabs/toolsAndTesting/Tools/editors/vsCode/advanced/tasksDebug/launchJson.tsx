import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LaunchJson = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/tasksDebug/launchJson';

  return (
    <>
      <PageLayout>
        <PageTitle title="launch.json" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LaunchJson;
