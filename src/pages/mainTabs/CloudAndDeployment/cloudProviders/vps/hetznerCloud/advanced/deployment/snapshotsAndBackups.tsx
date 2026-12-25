import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SnapshotsAndBackups = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/deployment/snapshotsAndBackups';

  return (
    <>
      <PageLayout>
        <PageTitle title="Snapshots & Backups" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SnapshotsAndBackups;
