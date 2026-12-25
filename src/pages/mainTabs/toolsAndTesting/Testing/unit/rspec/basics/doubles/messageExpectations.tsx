import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MessageExpectations = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/basics/doubles/messageExpectations';

  return (
    <>
      <PageLayout>
        <PageTitle title="Message Expectations" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MessageExpectations;
