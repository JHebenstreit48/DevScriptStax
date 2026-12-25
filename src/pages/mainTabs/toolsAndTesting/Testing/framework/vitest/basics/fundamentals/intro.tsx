import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Intro = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/basics/fundamentals/intro';

  return (
    <>
      <PageLayout>
        <PageTitle title="Intro" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Intro;
