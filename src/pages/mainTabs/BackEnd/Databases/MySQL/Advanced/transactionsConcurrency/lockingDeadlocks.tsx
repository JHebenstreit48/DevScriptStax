import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LockingDeadlocks = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/transactionsConcurrency/lockingDeadlocks';

  return (
    <>
      <PageLayout>
        <PageTitle title="Locking & Deadlocks" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LockingDeadlocks;
