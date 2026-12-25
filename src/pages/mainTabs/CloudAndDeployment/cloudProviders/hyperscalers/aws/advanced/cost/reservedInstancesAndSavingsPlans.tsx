import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ReservedInstancesAndSavingsPlans = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/cost/reservedInstancesAndSavingsPlans';

  return (
    <>
      <PageLayout>
        <PageTitle title="Reserved Instances & Savings Plans" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ReservedInstancesAndSavingsPlans;
