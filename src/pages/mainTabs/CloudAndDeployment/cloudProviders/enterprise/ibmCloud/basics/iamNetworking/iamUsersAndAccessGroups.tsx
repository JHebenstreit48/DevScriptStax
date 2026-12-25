import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const IAMUsersAndAccessGroups = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/iamNetworking/iamUsersAndAccessGroups';

  return (
    <>
      <PageLayout>
        <PageTitle title="IAM Users & Access Groups" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default IAMUsersAndAccessGroups;
