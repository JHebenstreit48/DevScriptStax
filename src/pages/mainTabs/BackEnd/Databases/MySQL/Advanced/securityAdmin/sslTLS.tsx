import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SSLTLS = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/securityAdmin/sslTLS';

  return (
    <>
      <PageLayout>
        <PageTitle title="SSL/TLS" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SSLTLS;
