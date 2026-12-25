import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Sinon = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/mocha/basics/assertionsSpies/sinon';

  return (
    <>
      <PageLayout>
        <PageTitle title="Sinon Spies/Mocks" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Sinon;
