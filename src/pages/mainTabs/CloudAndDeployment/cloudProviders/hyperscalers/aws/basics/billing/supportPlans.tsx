import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SupportPlans = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/billing/supportPlans';

  return (
    <>
      <PageLayout>
        <PageTitle title="Support Plans" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SupportPlans;
