import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Rails = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/advanced/frameworks/rails';

  return (
    <>
      <PageLayout>
        <PageTitle title="Rails Integration" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Rails;
