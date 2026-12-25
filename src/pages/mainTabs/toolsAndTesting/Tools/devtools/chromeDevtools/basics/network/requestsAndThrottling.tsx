import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RequestsAndThrottling = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/basics/network/requestsAndThrottling';

  return (
    <>
      <PageLayout>
        <PageTitle title="Requests & Throttling" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RequestsAndThrottling;
