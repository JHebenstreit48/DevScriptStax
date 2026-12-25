import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Reporters = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/mocha/advanced/reportersPatterns/reporters';

  return (
    <>
      <PageLayout>
        <PageTitle title="Reporters" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Reporters;
