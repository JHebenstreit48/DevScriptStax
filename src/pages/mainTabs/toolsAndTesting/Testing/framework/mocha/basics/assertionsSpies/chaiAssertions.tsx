import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ChaiAssertions = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/mocha/basics/assertionsSpies/chaiAssertions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Chai Assertions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ChaiAssertions;
