import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SetUpTearDown = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/advanced/fixturesLifecycle/setupTearDown';

  return (
    <>
      <PageLayout>
        <PageTitle title="setUp/tearDown" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SetUpTearDown;
