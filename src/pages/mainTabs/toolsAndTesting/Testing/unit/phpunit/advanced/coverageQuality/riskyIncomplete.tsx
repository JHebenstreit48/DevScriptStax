import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RiskyIncomplete = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/advanced/coverageQuality/riskyIncomplete';

  return (
    <>
      <PageLayout>
        <PageTitle title="Risky & Incomplete" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RiskyIncomplete;
