import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const INNERJOIN = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Basics/joins/innerJOIN';

  return (
    <>
      <PageLayout>
        <PageTitle title="INNER JOIN" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default INNERJOIN;
