import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CostManagementTools = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/billing/costManagementTools';

  return (
    <>
      <PageLayout>
        <PageTitle title="Cost Management Tools" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CostManagementTools;
