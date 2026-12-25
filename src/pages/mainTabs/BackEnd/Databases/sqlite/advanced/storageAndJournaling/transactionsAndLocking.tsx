import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TransactionsAndLocking = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/advanced/storageAndJournaling/transactionsAndLocking';

  return (
    <>
      <PageLayout>
        <PageTitle title="Transactions & Locking" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TransactionsAndLocking;
