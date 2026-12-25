import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AuditLogging = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/securityAdmin/auditLogging';

  return (
    <>
      <PageLayout>
        <PageTitle title="Audit & Logging" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AuditLogging;
