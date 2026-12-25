import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DotenvFiles = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/basics/loading/dotenvFiles';

  return (
    <>
      <PageLayout>
        <PageTitle title=".env Files" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DotenvFiles;
