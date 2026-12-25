import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RIGHTJOIN = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Basics/joins/rightJOIN';

  return (
    <>
      <PageLayout>
        <PageTitle title="RIGHT JOIN" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RIGHTJOIN;
