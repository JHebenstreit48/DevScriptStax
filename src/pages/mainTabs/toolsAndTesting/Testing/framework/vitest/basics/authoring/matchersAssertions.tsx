import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MatchersAssertions = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/basics/authoring/matchersAssertions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Matchers & Assertions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MatchersAssertions;
