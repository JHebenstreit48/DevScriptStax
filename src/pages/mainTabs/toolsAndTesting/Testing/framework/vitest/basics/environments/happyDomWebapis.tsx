import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HappyDomWebapis = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/basics/environments/happyDomWebapis';

  return (
    <>
      <PageLayout>
        <PageTitle title="happy-dom & Web APIs" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HappyDomWebapis;
