import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FilesFolders = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/workspace/filesFolders';

  return (
    <>
      <PageLayout>
        <PageTitle title="Files & Folders" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FilesFolders;
