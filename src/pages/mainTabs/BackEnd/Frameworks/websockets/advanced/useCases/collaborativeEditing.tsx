import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CollaborativeEditing = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/advanced/useCases/collaborativeEditing';

  return (
    <>
      <PageLayout>
        <PageTitle title="Collaborative Editing" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CollaborativeEditing;
