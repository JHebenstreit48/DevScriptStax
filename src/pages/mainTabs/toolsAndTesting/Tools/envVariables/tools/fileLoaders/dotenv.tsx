import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Dotenv = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/tools/fileLoaders/dotenv';

  return (
    <>
      <PageLayout>
        <PageTitle title="dotenv" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Dotenv;
