import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DotenvExpand = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/tools/fileLoaders/dotenvExpand';

  return (
    <>
      <PageLayout>
        <PageTitle title="dotenv-expand" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DotenvExpand;
