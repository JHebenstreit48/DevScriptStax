import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WatsonAPIs = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/aiData/watsonAPIs';

  return (
    <>
      <PageLayout>
        <PageTitle title="Watson APIs" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WatsonAPIs;
