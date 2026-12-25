import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CDK = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/infrastructureAsCode/cdk';

  return (
    <>
      <PageLayout>
        <PageTitle title="CDK" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CDK;
