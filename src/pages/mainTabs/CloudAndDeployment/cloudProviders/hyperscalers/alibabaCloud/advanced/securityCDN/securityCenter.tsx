import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SecurityCenter = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/securityCDN/securityCenter';

  return (
    <>
      <PageLayout>
        <PageTitle title="Security Center" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SecurityCenter;
