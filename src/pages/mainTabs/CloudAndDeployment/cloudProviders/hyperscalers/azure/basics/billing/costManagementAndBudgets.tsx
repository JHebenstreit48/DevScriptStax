import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CostManagementAndBudgets = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/billing/costManagementAndBudgets';

  return (
    <>
      <PageLayout>
        <PageTitle title="Cost Management & Budgets" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CostManagementAndBudgets;
