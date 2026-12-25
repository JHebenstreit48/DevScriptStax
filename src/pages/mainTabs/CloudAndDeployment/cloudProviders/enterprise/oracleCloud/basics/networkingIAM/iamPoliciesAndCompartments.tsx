import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const IAMPoliciesAndCompartments = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/oracleCloud/basics/networkingIAM/iamPoliciesAndCompartments';

  return (
    <>
      <PageLayout>
        <PageTitle title="IAM Policies & Compartments" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default IAMPoliciesAndCompartments;
