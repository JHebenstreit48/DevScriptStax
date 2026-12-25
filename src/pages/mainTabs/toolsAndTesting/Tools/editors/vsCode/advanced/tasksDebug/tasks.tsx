import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Tasks = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/tasksDebug/tasks';

  return (
    <>
      <PageLayout>
        <PageTitle title="Tasks" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Tasks;
