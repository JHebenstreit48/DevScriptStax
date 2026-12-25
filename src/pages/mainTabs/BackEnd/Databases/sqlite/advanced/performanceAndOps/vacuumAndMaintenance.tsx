import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VACUUMAndMaintenance = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/advanced/performanceAndOps/vacuumAndMaintenance';

  return (
    <>
      <PageLayout>
        <PageTitle title="VACUUM & Maintenance" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VACUUMAndMaintenance;
