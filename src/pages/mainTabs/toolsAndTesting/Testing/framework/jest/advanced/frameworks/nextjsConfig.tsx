import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NextjsConfig = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/jest/advanced/frameworks/nextjsConfig';

  return (
    <>
      <PageLayout>
        <PageTitle title="Next.js Config" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NextjsConfig;
