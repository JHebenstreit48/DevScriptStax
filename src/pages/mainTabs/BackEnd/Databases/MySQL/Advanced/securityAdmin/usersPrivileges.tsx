import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const UsersPrivileges = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/securityAdmin/usersPrivileges';

  return (
    <>
      <PageLayout>
        <PageTitle title="Users & Privileges" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default UsersPrivileges;
