import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LEFTJOIN = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Basics/joins/leftJOIN';

  return (
    <>
      <PageLayout>
        <PageTitle title="LEFT JOIN" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LEFTJOIN;
