import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FileConventions = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/basics/fundamentals/fileConventions';

  return (
    <>
      <PageLayout>
        <PageTitle title="File Conventions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FileConventions;
