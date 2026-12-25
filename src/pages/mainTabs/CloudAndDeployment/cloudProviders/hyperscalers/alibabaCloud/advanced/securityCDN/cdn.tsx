import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CDN = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/securityCDN/cdn';

  return (
    <>
      <PageLayout>
        <PageTitle title="Alibaba Cloud CDN" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CDN;
