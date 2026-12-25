import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DebuggingTips = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/tasksDebug/debuggingTips';

  return (
    <>
      <PageLayout>
        <PageTitle title="Debugging Tips" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DebuggingTips;
