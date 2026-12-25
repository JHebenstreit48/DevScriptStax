import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DotenvExample = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/tools/workflow/dotenvExample';

  return (
    <>
      <PageLayout>
        <PageTitle title=".env.example" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DotenvExample;
