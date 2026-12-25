import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AlibabaCloudCLI = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/automation/alibabaCloudCLI';

  return (
    <>
      <PageLayout>
        <PageTitle title="Alibaba Cloud CLI" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AlibabaCloudCLI;
