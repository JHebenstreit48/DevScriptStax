import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WorkspaceVsUser = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/workspace/workspaceVsUser';

  return (
    <>
      <PageLayout>
        <PageTitle title="Workspace vs User" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WorkspaceVsUser;
